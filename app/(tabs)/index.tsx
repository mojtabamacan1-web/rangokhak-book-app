/* eslint-disable react-hooks/static-components */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { VideoView, useVideoPlayer } from "expo-video";
import { useFonts } from "expo-font";
import { useEffect, useMemo, useRef, useState } from "react";
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, useColorScheme, View } from "react-native";
import book from "@/assets/book-content.json";

type Block = (typeof book.blocks)[number];
type Mode = "home" | "read" | "contents" | "search";

function IntroVideo({ onFinished }: { onFinished: () => void }) {
  const player = useVideoPlayer(require("@/assets/video/intro.mp4"), (videoPlayer) => {
    videoPlayer.muted = false;
    videoPlayer.loop = false;
    videoPlayer.play();
  });
  useEffect(() => {
    const subscription = player.addListener("playToEnd", onFinished);
    return () => subscription.remove();
  }, [player, onFinished]);
  return <View style={s.introScreen}><VideoView player={player} contentFit="contain" nativeControls={false} style={s.introVideo} /><Pressable onPress={onFinished} style={s.skipIntro}><Text style={s.skipIntroText}>رد کردن و ورود به کتاب</Text></Pressable></View>;
}
const gold = "#D6A84A";
const light = { bg: "#F6F0E5", panel: "#FFFDF8", text: "#17202B", muted: "#6C6B66", line: "#E3D6BE" };
const dark = { bg: "#101A24", panel: "#172433", text: "#F6F0E5", muted: "#B8B6AF", line: "#304052" };
const imageSources: Record<string, number> = {
  "image10.png": require("@/assets/book-images/image10.png"),
  "image11.jpg": require("@/assets/book-images/image11.jpg"),
  "image12.jpg": require("@/assets/book-images/image12.jpg"),
  "image13.jpg": require("@/assets/book-images/image13.jpg"),
  "image14.png": require("@/assets/book-images/image14.png"),
  "image15.jpg": require("@/assets/book-images/image15.jpg"),
  "image16.jpg": require("@/assets/book-images/image16.jpg"),
  "image17.jpg": require("@/assets/book-images/image17.jpg"),
  "image18.jpg": require("@/assets/book-images/image18.jpg"),
  "image19.jpg": require("@/assets/book-images/image19.jpg"),
  "image2.jpg": require("@/assets/book-images/image2.jpg"),
  "image20.jpg": require("@/assets/book-images/image20.jpg"),
  "image21.jpg": require("@/assets/book-images/image21.jpg"),
  "image22.jpg": require("@/assets/book-images/image22.jpg"),
  "image23.jpg": require("@/assets/book-images/image23.jpg"),
  "image24.jpg": require("@/assets/book-images/image24.jpg"),
  "image25.jpg": require("@/assets/book-images/image25.jpg"),
  "image26.jpg": require("@/assets/book-images/image26.jpg"),
  "image27.jpg": require("@/assets/book-images/image27.jpg"),
  "image28.jpg": require("@/assets/book-images/image28.jpg"),
  "image29.jpg": require("@/assets/book-images/image29.jpg"),
  "image3.png": require("@/assets/book-images/image3.png"),
  "image30.png": require("@/assets/book-images/image30.png"),
  "image31.png": require("@/assets/book-images/image31.png"),
  "image32.png": require("@/assets/book-images/image32.png"),
  "image33.png": require("@/assets/book-images/image33.png"),
  "image34.png": require("@/assets/book-images/image34.png"),
  "image35.png": require("@/assets/book-images/image35.png"),
  "image36.png": require("@/assets/book-images/image36.png"),
  "image37.png": require("@/assets/book-images/image37.png"),
  "image38.png": require("@/assets/book-images/image38.png"),
  "image39.png": require("@/assets/book-images/image39.png"),
  "image4.png": require("@/assets/book-images/image4.png"),
  "image40.png": require("@/assets/book-images/image40.png"),
  "image41.png": require("@/assets/book-images/image41.png"),
  "image42.jpg": require("@/assets/book-images/image42.jpg"),
  "image43.jpg": require("@/assets/book-images/image43.jpg"),
  "image44.jpg": require("@/assets/book-images/image44.jpg"),
  "image45.png": require("@/assets/book-images/image45.png"),
  "image46.png": require("@/assets/book-images/image46.png"),
  "image48.png": require("@/assets/book-images/image48.png"),
  "image49.jpg": require("@/assets/book-images/image49.jpg"),
  "image5.png": require("@/assets/book-images/image5.png"),
  "image50.png": require("@/assets/book-images/image50.png"),
  "image51.png": require("@/assets/book-images/image51.png"),
  "image52.png": require("@/assets/book-images/image52.png"),
  "image53.png": require("@/assets/book-images/image53.png"),
  "image54.png": require("@/assets/book-images/image54.png"),
  "image55.png": require("@/assets/book-images/image55.png"),
  "image56.png": require("@/assets/book-images/image56.png"),
  "image57.png": require("@/assets/book-images/image57.png"),
  "image58.png": require("@/assets/book-images/image58.png"),
  "image59.png": require("@/assets/book-images/image59.png"),
  "image6.png": require("@/assets/book-images/image6.png"),
  "image60.png": require("@/assets/book-images/image60.png"),
  "image61.png": require("@/assets/book-images/image61.png"),
  "image7.png": require("@/assets/book-images/image7.png"),
  "image8.png": require("@/assets/book-images/image8.png"),
  "image9.png": require("@/assets/book-images/image9.png"),
};

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({ BookArabic: require("@/assets/fonts/NotoSansArabic-Regular.ttf"), BookArabicBold: require("@/assets/fonts/NotoSansArabic-Bold.ttf") });
  const palette = useColorScheme() === "dark" ? dark : light;
  const [mode, setMode] = useState<Mode>("home");
  const [showIntro, setShowIntro] = useState(true);
  const [query, setQuery] = useState("");
  const [fontSize, setFontSize] = useState(18);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const listRef = useRef<FlatList<Block>>(null);
  useEffect(() => { Promise.all([AsyncStorage.getItem("rangokhak.fontSize"), AsyncStorage.getItem("rangokhak.bookmarks")]).then(([size, marks]) => { if (size) setFontSize(Number(size)); if (marks) setBookmarks(JSON.parse(marks)); }); }, []);
  const chapters = useMemo(() => book.blocks.filter((b) => b.type === "h1" || b.type === "h2"), []);
  const filtered = useMemo(() => { const q = query.trim().toLowerCase(); return q ? book.blocks.filter((b) => b.text.toLowerCase().includes(q)) : book.blocks; }, [query]);
  if (!fontsLoaded) return null;
  if (showIntro) return <IntroVideo onFinished={() => setShowIntro(false)} />;
  const saveSize = (n: number) => { const value = Math.min(26, Math.max(14, n)); setFontSize(value); AsyncStorage.setItem("rangokhak.fontSize", String(value)); };
  const toggleBookmark = (id: number) => { const next = bookmarks.includes(id) ? bookmarks.filter((x) => x !== id) : [...bookmarks, id]; setBookmarks(next); AsyncStorage.setItem("rangokhak.bookmarks", JSON.stringify(next)); };
  const openChapter = (block: Block) => { setMode("read"); const index = book.blocks.findIndex((b) => b.id === block.id); setTimeout(() => listRef.current?.scrollToIndex({ index: Math.max(index, 0), animated: false }), 80); };
  const Header = () => <View style={[s.header, { backgroundColor: palette.panel, borderBottomColor: palette.line }]}><View style={s.headerTitle}><Text style={[s.eyebrow, { color: gold }]}>از دل خاک تا پیکسل</Text><Text style={[s.appTitle, { color: palette.text }]}>جادوی رنگ و خاک</Text></View><Pressable onPress={() => setMode("home")}><Text style={{ color: palette.text, fontSize: 23 }}>⌂</Text></Pressable></View>;
  const renderBlock = ({ item }: { item: Block }) => { if (item.type === "image") return <View style={s.imageBlock}><Image source={imageSources[item.image ?? ""]} contentFit="contain" style={s.bookImage} /></View>; const heading = item.type === "h1" || item.type === "h2" || item.type === "h3"; return <View style={[s.block, { borderBottomColor: palette.line }]}><View style={s.blockTop}><Pressable onPress={() => toggleBookmark(item.id)}><Text style={[s.bookmark, { color: bookmarks.includes(item.id) ? gold : palette.muted }]}>{bookmarks.includes(item.id) ? "★" : "☆"}</Text></Pressable><Text style={[s.body, { color: palette.text, fontSize: heading ? (item.type === "h1" ? fontSize + 5 : fontSize + 2) : fontSize }, heading && s.heading, item.type === "h1" && s.chapter]}>{item.text}</Text></View></View>; };
  if (mode === "home") return <SafeAreaView style={[s.safe, { backgroundColor: palette.bg }]}><FlatList data={[{ key: "home" }]} keyExtractor={(x) => x.key} renderItem={() => <View style={s.home}><View style={s.heroTop}><View style={s.heroCopy}><Text style={[s.eyebrow, { color: gold }]}>راهنمای جامع</Text><Text style={[s.heroTitle, { color: palette.text }]}>جادوی رنگ{`\n`}و خاک</Text><Text style={[s.heroSubtitle, { color: palette.muted }]}>طراحی و چاپ دیجیتال بر روی کاشی، سرامیک و پرسلان</Text><Text style={[s.author, { color: palette.text }]}>تألیف: مهندس مجتبی زارع</Text></View><Image source={require("@/assets/book-cover.png")} contentFit="cover" style={s.cover} /></View><View style={[s.quoteCard, { backgroundColor: palette.panel, borderColor: palette.line }]}><Text style={[s.quote, { color: palette.text }]}>«رنگ، در مسیر عبور از پیکسل تا کوره، داستان تازه‌ای پیدا می‌کند.»</Text><Text style={[s.quoteLabel, { color: palette.muted }]}>یک کتاب فنی برای طراحان و اهل صنعت</Text></View><View style={s.actions}><Pressable onPress={() => setMode("read")} style={[s.primaryAction, { backgroundColor: gold }]}><Text style={s.primaryText}>شروع مطالعه</Text><Text style={s.actionArrow}>←</Text></Pressable><Pressable onPress={() => setMode("contents")} style={[s.secondaryAction, { borderColor: gold }]}><Text style={[s.secondaryText, { color: palette.text }]}>فهرست فصل‌ها</Text></Pressable></View><View style={s.quickRow}><Pressable onPress={() => setMode("search")} style={[s.quickCard, { backgroundColor: palette.panel, borderColor: palette.line }]}><Text style={s.quickIcon}>⌕</Text><Text style={[s.quickText, { color: palette.text }]}>جست‌وجو</Text></Pressable><Pressable onPress={() => setMode("read")} style={[s.quickCard, { backgroundColor: palette.panel, borderColor: palette.line }]}><Text style={s.quickIcon}>☆</Text><Text style={[s.quickText, { color: palette.text }]}>نشانک‌ها {bookmarks.length ? `(${bookmarks.length})` : ""}</Text></Pressable><Pressable onPress={() => saveSize(fontSize === 18 ? 22 : 18)} style={[s.quickCard, { backgroundColor: palette.panel, borderColor: palette.line }]}><Text style={s.quickIcon}>Aa</Text><Text style={[s.quickText, { color: palette.text }]}>اندازه متن</Text></Pressable></View></View>} /></SafeAreaView>;
  if (mode === "contents") return <SafeAreaView style={[s.safe, { backgroundColor: palette.bg }]}><Header /><FlatList data={chapters} keyExtractor={(x) => String(x.id)} contentContainerStyle={s.listContent} renderItem={({ item }) => <Pressable onPress={() => openChapter(item)} style={[s.chapterRow, { borderBottomColor: palette.line }]}><Text style={[s.chapterNumber, { color: gold }]}>›</Text><Text style={[s.chapterLabel, { color: palette.text }]}>{item.text}</Text></Pressable>} ListHeaderComponent={<Text style={[s.sectionTitle, { color: palette.text }]}>فهرست کتاب</Text>} /></SafeAreaView>;
  const data = mode === "search" ? filtered : book.blocks;
  return <SafeAreaView style={[s.safe, { backgroundColor: palette.bg }]}><Header /><View style={[s.readerTools, { backgroundColor: palette.panel, borderBottomColor: palette.line }]}>{mode === "search" ? <TextInput autoFocus value={query} onChangeText={setQuery} placeholder="در متن کتاب جست‌وجو کنید" placeholderTextColor={palette.muted} style={[s.searchInput, { color: palette.text, borderColor: palette.line }]} /> : <Text style={[s.readerLabel, { color: palette.muted }]}>متن کامل کتاب</Text>}<View style={s.toolButtons}><Pressable onPress={() => saveSize(fontSize - 1)}><Text style={[s.toolButton, { color: palette.text }]}>−</Text></Pressable><Text style={[s.sizeLabel, { color: palette.muted }]}>{fontSize}</Text><Pressable onPress={() => saveSize(fontSize + 1)}><Text style={[s.toolButton, { color: palette.text }]}>+</Text></Pressable>{mode !== "search" && <Pressable onPress={() => setMode("search")}><Text style={[s.toolButton, { color: gold }]}>⌕</Text></Pressable>}<Pressable onPress={() => setMode("contents")}><Text style={[s.toolButton, { color: gold }]}>☰</Text></Pressable></View></View><FlatList ref={listRef} data={data} keyExtractor={(x) => String(x.id)} renderItem={renderBlock} contentContainerStyle={s.readerContent} initialNumToRender={18} onScrollToIndexFailed={(info) => setTimeout(() => listRef.current?.scrollToIndex({ index: info.index, animated: false }), 200)} ListHeaderComponent={mode === "read" ? <Text style={[s.readerIntro, { color: palette.text }]}>به نام خدا که رنگ را در دل خاک آفرید</Text> : <Text style={[s.searchResult, { color: palette.muted }]}>{filtered.length} نتیجه</Text>} /></SafeAreaView>;
}
const s = StyleSheet.create({ introScreen: { flex: 1, backgroundColor: "#050505", justifyContent: "center", alignItems: "center" }, introVideo: { width: "100%", height: "100%" }, skipIntro: { position: "absolute", bottom: 30, right: 18, backgroundColor: "rgba(0,0,0,0.62)", borderColor: "rgba(255,255,255,0.45)", borderWidth: 1, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10 }, skipIntroText: { color: "#FFFFFF", fontFamily: "BookArabic", fontSize: 13 }, safe: { flex: 1 }, home: { padding: 20, paddingTop: 26, paddingBottom: 42 }, heroTop: { flexDirection: "row-reverse", alignItems: "center", gap: 18, marginBottom: 22 }, heroCopy: { flex: 1, alignItems: "flex-end" }, eyebrow: { fontSize: 13, fontWeight: "700", letterSpacing: 1, textAlign: "right" }, heroTitle: { fontSize: 38, lineHeight: 47, fontWeight: "900", textAlign: "right", marginTop: 6 }, appTitle: { fontSize: 19, fontWeight: "900" }, heroSubtitle: { fontSize: 15, lineHeight: 24, textAlign: "right", marginTop: 12 }, author: { fontSize: 14, fontWeight: "700", marginTop: 12, textAlign: "right" }, cover: { width: 142, height: 214, borderRadius: 12 }, quoteCard: { borderWidth: 1, borderRadius: 16, padding: 18, marginBottom: 20 }, quote: { textAlign: "right", fontSize: 17, lineHeight: 29, fontWeight: "600" }, quoteLabel: { textAlign: "right", fontSize: 12, marginTop: 9 }, actions: { gap: 11 }, primaryAction: { borderRadius: 13, paddingVertical: 15, paddingHorizontal: 18, flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center" }, primaryText: { color: "#17202B", fontSize: 17, fontWeight: "800" }, actionArrow: { color: "#17202B", fontSize: 22 }, secondaryAction: { borderWidth: 1.5, borderRadius: 13, paddingVertical: 13, alignItems: "center" }, secondaryText: { fontSize: 16, fontWeight: "700" }, quickRow: { flexDirection: "row-reverse", gap: 8, marginTop: 22 }, quickCard: { flex: 1, borderWidth: 1, borderRadius: 13, paddingVertical: 14, alignItems: "center", minHeight: 78 }, quickIcon: { color: gold, fontSize: 24, marginBottom: 4 }, quickText: { fontSize: 12, fontWeight: "700", textAlign: "center" }, header: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 18, paddingVertical: 12, borderBottomWidth: 1 }, headerTitle: { alignItems: "flex-end" }, homeButton: { padding: 6 }, sectionTitle: { textAlign: "right", fontSize: 27, fontWeight: "900", marginBottom: 14 }, listContent: { padding: 20, paddingBottom: 40 }, chapterRow: { flexDirection: "row-reverse", alignItems: "center", gap: 10, paddingVertical: 15, borderBottomWidth: 1 }, chapterNumber: { fontSize: 27, fontWeight: "900" }, chapterLabel: { flex: 1, textAlign: "right", fontSize: 16, lineHeight: 26, fontWeight: "700" }, readerTools: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 15, paddingVertical: 9, borderBottomWidth: 1 }, readerLabel: { fontSize: 14, fontWeight: "700" }, toolButtons: { flexDirection: "row-reverse", alignItems: "center", gap: 12 }, toolButton: { fontSize: 25, fontWeight: "700", paddingHorizontal: 3 }, sizeLabel: { fontSize: 12, minWidth: 18, textAlign: "center" }, searchInput: { flex: 1, textAlign: "right", borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, fontSize: 14, marginLeft: 12 }, readerContent: { paddingHorizontal: 24, paddingBottom: 60, paddingTop: 12 }, imageBlock: { width: "100%", marginVertical: 14, alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 12, overflow: "hidden" }, bookImage: { width: "100%", height: 230 }, readerIntro: { textAlign: "center", fontSize: 20, fontFamily: "BookArabicBold", fontWeight: "800", paddingVertical: 28, lineHeight: 38 }, searchResult: { textAlign: "right", paddingVertical: 14 }, block: { paddingVertical: 9, marginBottom: 2 }, blockTop: { flexDirection: "row-reverse", alignItems: "flex-start", gap: 8 }, bookmark: { width: 22, fontSize: 20, textAlign: "center", paddingTop: 2 }, body: { flex: 1, textAlign: "right", writingDirection: "rtl", lineHeight: 35, fontFamily: "BookArabic", letterSpacing: 0.05 }, heading: { fontFamily: "BookArabicBold", fontWeight: "900", lineHeight: 40, paddingTop: 14, paddingBottom: 8 }, chapter: { color: gold, fontSize: 22, lineHeight: 42 } });
