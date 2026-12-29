import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "ダイゴのメタグロスex" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 340,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "ダイゴのメタング" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "エクスブート" },
			effect: {
				ja: "自分の番に1回使える。自分の山札から「基本超エネルギー」と「基本鋼エネルギー」をそれぞれ1枚まで選び、自分の超または鋼ポケモンに好きなようにつける。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "メタルスタンプ" },
			damage: 200,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 812466,
				tcgplayer: 619280,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [376],
}

export default card
