import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHK"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "奧琳博士的氣魄",
		th: "จิตมุ่งมั่นของศาสตราจารย์โอลิม",
		id: "Keintensan Profesor Olim"
	},

	illustrator: "Megumi Mizutani",
	category: "Trainer",

	effect: {
		'zh-tw': "選擇最多2隻自己的「古代」寶可夢，從棄牌區附給那些寶可夢各1張基本能量卡。然後，從自己的牌庫抽出3張卡。",
		th: "เลือกโปเกมอน [โบราณ] ฝ่ายเราได้สูงสุด 2 ตัว นำการ์ดพลังงานพื้นฐานจากตำแหน่งทิ้งการ์ดมาติดตัวละ 1 ใบ หลังจากนั้น จั่วการ์ด 3 ใบจากสำรับการ์ดฝ่ายเรา",
		id: "Pilih paling banyak 2 Pokémon Purba sendiri, lalu kenakan Energi Dasar masing-masing 1 lembar dari Trash. Setelah itu, ambil 3 kartu dari atas Deck sendiri."
	},

	trainerType: "Supporter",
	regulationMark: "G"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ビーダル" },
	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "川を 木の幹や 泥の ダムで  せき止めて 住処を 作る。  働き者として 知られている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビッパ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はたらくまえば" },
			effect: { ja: "自分の番に1回使える。自分の手札が5枚になるように、山札を引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "テールスマッシュ" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752268,
				tcgplayer: 588712,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [400],
}

export const localized = { ja }
export default card