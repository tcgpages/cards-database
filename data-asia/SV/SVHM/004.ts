import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "鐵臂膀",
		th: "แขนเหล็ก",
		id: "Iron Hands"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: {
		'zh-tw': "與某本探險記裡記載的一種叫做鐵臂膀的物體 有許多相似處的寶可夢。",
		th: "โปเกมอนที่มีความคล้ายคลึงกับวัตถุที่เรียกว่าแขนเหล็กที่ระบุไว้ในบันทึกการสำรวจเล่มหนึ่งหลายข้อ",
		id: "Pokémon yang memiliki banyak poin kemiripan dengan objek bernama Iron Hands yang tertera dalam sebuah jurnal ekspedisi."
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "衝擊波",
			th: "ช็อกเวฟ",
			id: "Shock Wave"
		},

		effect: {
			'zh-tw': "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【麻痺】。",
			th: "ทอยเหรียญ 1 ครั้งถ้าออกหัว จะทำให้โปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามเป็นสภาวะ[ชา]",
			id: "Lempar koin 1 kali. Jika hasilnya sisi depan, ubah kondisi Pokémon Bertarung lawan menjadi Lumpuh."
		},

		damage: 30,
		cost: ["Lightning", "Colorless"]
	}, {
		name: {
			'zh-tw': "超合金之手",
			th: "ซูเปอร์อัลลอยแฮนด์",
			id: "Tangan Aloi Super"
		},

		effect: {
			'zh-tw': "若對手的戰鬥寶可夢為「寶可夢【ex】・【V】」，則增加80點傷害。",
			th: "ถ้าโปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามเป็น [โปเกมอน【ex】 /【V】] การโจมตีนี้จะเพิ่มแดเมจอีก 80",
			id: "Jika Pokémon Bertarung lawan adalah Pokémon {ex}/{V}, kerusakan yang diberikan bertambah sejumlah 80."
		},

		damage: "80+",
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "H"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ワンパチ" },
	illustrator: "kurumitsu",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "走る ときに しっぽの 根元から  電気を 生み出す。 ガラルでは  牧羊犬として 人気。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きまぐれタックル" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752322,
				tcgplayer: 588753,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [835],
}

export const localized = { ja }
export default card