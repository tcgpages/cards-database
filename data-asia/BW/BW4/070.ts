import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "エンテイEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ほのおのキバ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "グランドフレイム" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分のトラッシュから炎エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569303,
				tcgplayer: 601381,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [244],
}

export default card
