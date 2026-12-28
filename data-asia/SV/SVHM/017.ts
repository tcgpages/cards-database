import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "竹蘭的霸氣",
		th: "ความทะเยอทะยานของชิโรนะ",
		id: "Aspirasi Cynthia"
	},

	illustrator: "Megumi Mizutani",
	category: "Trainer",

	effect: {
		'zh-tw': "從牌庫抽卡直到自己的手牌滿5張為止。在上個對手的回合，若自己的寶可夢【昏厥】了，則抽卡直到滿8張為止。",
		th: "จั่วการ์ดจากสำรับการ์ด จนได้การ์ดบนมือฝ่ายเราเป็น 5 ใบ ในเทิร์นก่อนของฝ่ายตรงข้าม ถ้าโปเกมอนฝ่ายเรา[หมดสภาพ] ให้จั่วจนได้การ์ด 8 ใบ",
		id: "Ambil kartu dari atas Deck hingga jumlah Kartu Pegangan sendiri menjadi 5 lembar. Jika pada giliran lawan sebelumnya, ada Pokémon sendiri yang KO, ambil kartu hingga jumlah Kartu Pegangan sendiri menjadi 8 lembar."
	},

	trainerType: "Supporter",
	regulationMark: "F"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "テツノコウベ" },
	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "古い 書物に 記された テツノコウベという 物体は このポケモンかも しれない。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "オートマーシャル" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを3個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブラストウインド" },
			damage: 110,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752335,
				tcgplayer: 588766,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [993],
}

export const localized = { ja }
export default card