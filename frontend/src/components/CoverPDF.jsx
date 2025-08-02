import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 12,
    fontFamily: "Helvetica",
    lineHeight: 1.6,
    color: "#333",
  },
  header: {
    fontSize: 14,
    marginBottom: 10,
    fontWeight: "bold",
  },
  contact: {
    marginBottom: 20,
  },
  section: {
    marginBottom: 12,
  },
});

const CoverPDF = ({ content }) => {
  const lines = content.split("\n");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.contact}>
          <Text style={styles.header}>Cover Letter</Text>
        </View>
        <View style={styles.section}>
          {lines.map((line, i) => (
            <Text key={i}>{line}</Text>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export default CoverPDF;
