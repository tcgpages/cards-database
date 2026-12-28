import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "鐵脖頸",
		th: "คอเหล็ก",
		id: "Iron Jugulis"
	},

	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: {
		'zh-tw': "古書裡所記載的叫做鐵脖頸的物體， 說不定就是這隻寶可夢。",
		th: "วัตถุที่เรียกว่าคอเหล็กที่ระบุในบันทึกเก่าแก่อาจเป็นโปเกมอนตัวนี้",
		id: "Kemungkinan Pokémon ini adalah objek bernama Iron Jugulis yang tertera dalam buku kuno."
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			'zh-tw': "自動用武",
			th: "ป้องกันตัวอัตโนมัติ",
			id: "Automartial"
		},

		effect: {
			'zh-tw': "這隻寶可夢在戰鬥場受到對手的寶可夢招式的傷害時，在使用招式的寶可夢身上放置3個傷害指示物。",
			th: "เมื่อโปเกมอนนี้ อยู่บนตำแหน่งต่อสู้และได้รับแดเมจของท่าต่อสู้จากโปเกมอนฝ่ายตรงข้าม วางตัวนับแดเมจ 3 ตัวบนโปเกมอนที่ใช้ท่าต่อสู้",
			id: "Saat Pokémon ini ada di Arena Bertarung dan menerima kerusakan akibat serangan dari Pokémon lawan, letakkan 3 Token Kerusakan pada Pokémon yang telah menggunakan serangan."
		}
	}],

	attacks: [{
		name: {
			'zh-tw': "爆破之風",
			th: "บลาสต์วินด์",
			id: "Blast Wind"
		},

		damage: 110,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "H"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "テツノブジン" },
	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "とある 探検記の中で テツノブジンという 名で 記された 物体の 可能性が ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ジェミニレーザー" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "しねんのやいば" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「しねんのやいば」が使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752328,
				tcgplayer: 588759,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [1006],
}

export const localized = { ja }
export default card