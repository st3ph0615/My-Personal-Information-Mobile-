import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Modal,
  TouchableOpacity,
} from "react-native";

export default function App() {

  const [previewImage, setPreviewImage] = useState(null);


  return (
    

    <ScrollView style={styles.container}>
      <StatusBar style="light" />

      {/* HERO */}
      <View style={styles.hero}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setPreviewImage(require("./assets/me.png"))}
        >
          <Image source={require("./assets/me.png")} style={styles.avatar} />
        </TouchableOpacity>

        <Text style={styles.name}>STEPHANIE SALVALEON</Text>
        <Text style={styles.subtitle}>
          Bachelor of Science in Information Technology
        </Text>
        <Text style={styles.subtitle}>
          Third Year
        </Text>
      </View>

      {/* ABOUT */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>About Me</Text>
        <Text style={styles.sectionText}>
          Hello! I’m Stephanie, and I am currently a third year student taking Bachelor of Science in Information Technology.
          I enjoy learning new things that are aligned with my aspired career and future goals. 
          Through my studies, I am developing skills that help me grow both academically and personally.
          In my free time, I like exploring different interests, improving my abilities, and working on tasks that challenge me to learn more.
        </Text>
      </View>

      {/* HOBBIES */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Interests & Passions</Text>

        <View style={styles.hobbyGrid}>
          {hobby("Music", "Singing allows me to express myself creatively.")}
          {hobby("Family & Friends", "I value meaningful moments with loved ones.")}
          {hobby("Watching Tutorials", "I enjoy continuously learning new things.")}
          {hobby("UI / Layout Design", "Creating clean, user-focused layouts.")}
          {hobby("Playing With My Dog", "Helps me unwind and stay balanced.")}
          {hobby("Front-End Coding", "Turning designs into functional apps.")}
        </View>
      </View>



      {/* EDUCATION */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Education</Text>

        {edu(
          "Bachelor of Science in Information Technology",
          "University of Science and Technology of Southern Philippines",
          "2023 – Present"
        )}

        {edu(
          "Senior High School (HUMSS)",
          "Baliwagan Senior High School",
          "2021 – 2023"
        )}

        {edu(
          "Junior High School",
          "Baliwagan National High School",
          "2017 – 2021"
        )}

        {edu(
          "Elementary",
          "Baliwagan Central School",
          "2011 – 2017"
        )}

      </View>

      {/* SKILLS */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Skills</Text>
        {skill("Figma", 87)}
        {skill("HTML", 85)}
        {skill("CSS", 85)}
        {skill("JavaScript", 80)}
      </View>

      {/* PORTFOLIO */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Portfolio</Text>

        {portfolio(
          require("./assets/redesign_web.png"),
          "Grotto Climbing & Yoga",
          "Website Redesign | UI/UX",
          setPreviewImage
        )}

        {portfolio(
          require("./assets/hero_sections.png"),
          "Hero Section Collection",
          "UI/UX Design",
          setPreviewImage
        )}

        {portfolio(
          require("./assets/caffeina.png"),
          "Caffeina",
          "Responsive Coffee Website",
          setPreviewImage
        )}

        {portfolio(
          require("./assets/campus_navigator.png"),
          "Campus Navigator",
          "Mobile Application",
          setPreviewImage
        )}

        {portfolio(
          require("./assets/packhaus.png"),
          "Packhaus",
          "Branding & Packaging Website",
          setPreviewImage
        )}
      </View>
      <Modal
      visible={!!previewImage}
      transparent
      animationType="fade"
      onRequestClose={() => setPreviewImage(null)}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity
          style={styles.modalClose}
          onPress={() => setPreviewImage(null)}
        >
          <Text style={{ color: "#fff", fontSize: 22 }}>✕</Text>
        </TouchableOpacity>

        <Image
          source={previewImage}
          style={styles.modalImage}
          resizeMode="contain"
        />
      </View>
    </Modal>

    </ScrollView>
  );
}

/* ===== COMPONENTS ===== */

function edu(title, school, year) {
  return (
    <View style={styles.card} key={title}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.muted}>{school}</Text>
      <Text style={styles.year}>{year}</Text>
    </View>
  );
}

function hobby(title, text) {
  return (
    <View style={styles.hobbyCard} key={title}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardText}>{text}</Text>
    </View>
  );
}



function skill(name, percent) {
  return (
    <View key={name} style={{ marginBottom: 16 }}>
      <Text style={styles.skillName}>{name}</Text>
      <View style={styles.skillBar}>
        <View style={[styles.skillFill, { width: `${percent}%` }]} />
      </View>
    </View>
  );
}

function portfolio(image, title, tag, openImage) {
  return (
    <TouchableOpacity
      style={styles.portfolioCard}
      onPress={() => openImage(image)}
      activeOpacity={0.85}
      key={title}
    >
      <Image source={image} style={styles.portfolioImage} />
      <View style={styles.portfolioBody}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.muted}>{tag}</Text>
      </View>
    </TouchableOpacity>
  );
}


/* ===== STYLES ===== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141414",
  },

  hero: {
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: "center",
    backgroundColor: "#ffffff",
  },

  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 16,
  },

  name: {
    fontSize: 22,
    fontWeight: "900",
    color: "#141414",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#141414",
    textAlign: "center",
    marginTop: 6,
  },

  section: {
    paddingHorizontal: 20,
    paddingVertical: 32,
  },

  sectionLabel: {
    fontSize: 18,
    color: "#e7dcc4",
    marginBottom: 16,
    fontWeight: "600",
  },

  sectionText: {
    fontSize: 14,
    color: "#e7dcc4",
    lineHeight: 22,
  },

  card: {
    backgroundColor: "#1f1f1f",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },

  cardTitle: {
    fontSize: 15,
    color: "#ffffff",
    marginBottom: 4,
  },

  cardText: {
    fontSize: 13,
    color: "rgba(231,220,196,0.7)",
    lineHeight: 20,
  },

  muted: {
    fontSize: 12,
    color: "rgba(231,220,196,0.7)",
  },

  year: {
    fontSize: 12,
    color: "#ffffff",
    marginTop: 4,
  },

  skillName: {
    fontSize: 12,
    color: "#e7dcc4",
  },

  skillBar: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 999,
    marginTop: 6,
  },

  skillFill: {
    height: "100%",
    backgroundColor: "#17d75a",
    borderRadius: 999,
  },

  /* PORTFOLIO */
  portfolioCard: {
    backgroundColor: "#1f1f1f",
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
  },

  portfolioImage: {
    width: "100%",
    height: 180,
  },

  portfolioBody: {
    padding: 14,
  },
  hobbyGrid: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
},

  hobbyCard: {
    backgroundColor: "#1f1f1f",
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    width: "48%",   // 2-column layout
  },
  hobbyGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  hobbyCard: {
    backgroundColor: "#1f1f1f",
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    width: "48%",   // 2-column layout
  },
  modalOverlay: {
  flex: 1,
  backgroundColor: "rgba(0,0,0,0.9)",
  justifyContent: "center",
  alignItems: "center",
  },

  modalImage: {
    width: "90%",
    height: "70%",
  },

  modalClose: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 10,
  },


});
