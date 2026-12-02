import { Card } from "../../../interfaces";
import Set from "../SV2a";

const card: Card = {
	set: Set,
	name: {
		ja: "ナゾノクサ",
		'zh-tw': "走路草",
		th: "นาโซโนะคุสะ",
		id: "Oddish",
	},

	illustrator: "Sekio",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: {
		ja: "昼間は 太陽を 避けるため 冷たい 地面に もぐっている。 月の光を 浴びて 育つ。",
		'zh-tw': "白天為了躲避太陽，會鑽進涼爽的地下。 藉由沐浴月光來成長。",
		th: "ช่วงกลางวันจะมุดอยู่ใต้ดินเย็น ๆ เพื่อหลบดวงอาทิตย์ เติบโตด้วยการอาบแสงจันทร์",
		id: "Pada siang hari, Oddish membenamkan diri ke dalam tanah yang dingin untuk menghindari matahari. Pokémon ini tumbuh dengan bermandikan cahaya bulan.",
	},

	stage: "Basic",

	attacks: [
		{
			name: {
				ja: "はっぱカッター",
				'zh-tw': "飛葉快刀",
				th: "คัตเตอร์ใบไม้",
				id: "Daun Pemotong",
			},
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "x2" }],
	resistances: [],

	variants: [
		{
			languages: ["ja"],
			type: "normal",
			thirdParty: {
				tcgplayer: 566388,
				cardmarket: 719485,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "normal",
			thirdParty: {
				cardmarket: 719485,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				tcgplayer: 566589,
				cardmarket: 837303,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 837303,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				tcgplayer: 566742,
				cardmarket: 837304,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				cardmarket: 837304,
			},
		},
	],

	retreat: 1,
	regulationMark: "G",
	rarity: "Common",
	dexId: [43],
};

export default card;
