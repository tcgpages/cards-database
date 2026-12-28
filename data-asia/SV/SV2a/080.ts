import { Card } from "../../../interfaces";
import Set from "../SV2a";

const card: Card = {
	set: Set,
	name: {
		ja: "ヤドラン",
		'zh-tw': "呆殼獸",
		th: "ยาโดรัน",
		id: "Slowbro",
	},

	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: {
		ja: "ヤドンが 海へ エサを 取りにいったとき シェルダーに 尻尾を かまれ ヤドランになった。",
		'zh-tw': "呆呆獸去海裡捕食時，被大舌貝咬住了尾巴， 於是就變成了呆殼獸。",
		th: "ยาดงโดนเชลเดอร์งับหางตอนออกไปหาอาหารแถวทะเลจนกลายเป็นยาโดรัน",
		id: "Ketika Slowpoke sedang mencari makan di laut, ekornya digigit oleh Shellder, lalu ia berevolusi menjadi Slowbro.",
	},

	stage: "Stage1",

	attacks: [
		{
			name: {
				ja: "おおあくび",
				'zh-tw': "大哈欠",
				th: "หาวปากกว้าง",
				id: "Menguap Lebar",
			},
			cost: ["Psychic"],
			effect: {
				ja: "おたがいのバトルポケモンを、それぞれねむりにする。",
				'zh-tw': "將雙方的戰鬥寶可夢【睡眠】。",
				th: "ทำให้โปเกมอนบนตำแหน่งต่อสู้ของทั้งสองฝ่าย แต่ละตัวเป็นสภาวะ[หลับ]",
				id: "Ubah kondisi Pokémon Bertarung kedua pemain masing-masing menjadi Tidur.",
			},
		},
		{
			name: {
				ja: "のんびりタックル",
				'zh-tw': "悠哉衝撞",
				th: "กระแทกเรื่อยเฉื่อย",
				id: "Serudukan Perlahan",
			},
			damage: 160,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: {
				ja: "この番、このポケモンに進化していたなら、このワザは失敗。",
				'zh-tw': "在這個回合，若進化成這隻寶可夢，則這個招式失敗。",
				th: "เทิร์นนี้ ถ้าวิวัฒนาการเป็นโปเกมอนนี้แล้ว ท่าต่อสู้นี้จะล้มเหลว",
				id: "Jika pada giliran ini, Pokémon berevolusi menjadi Pokémon ini, serangan ini gagal.",
			},
		},
	],

	weaknesses: [{ type: "Darkness", value: "x2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	variants: [
		{
			languages: ["ja"],
			type: "normal",
			thirdParty: {
				tcgplayer: 566425,
				cardmarket: 719522,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "normal",
			thirdParty: {
				cardmarket: 719522,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				tcgplayer: 566624,
				cardmarket: 837388,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 837388,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				tcgplayer: 566777,
				cardmarket: 837389,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				cardmarket: 837389,
			},
		},
	],

	evolveFrom: {
		ja: "ヤドン",
	},

	retreat: 2,
	regulationMark: "G",
	rarity: "Uncommon",
	dexId: [80],
};

export default card;
