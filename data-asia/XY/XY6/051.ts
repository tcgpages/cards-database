import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "レシラム" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],

	description: { ja: "レシラムの 尻尾が 燃えると 熱エネルギーで 大気が 動いて 世界の 天気が 変化する。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ターボブレイズ" },
			effect: { ja: "自分の手札から炎エネルギーを1枚選び、自分の竜ポケモンにつける。この特性は、このポケモンがバトル場にいるなら、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぐれんのつばさ" },
			damage: 110,
			cost: ["Fire", "Fire", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563660,
				tcgplayer: 603857,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563660 },
		},
	],
	rarity: "Rare",
	dexId: [643],
}

export default card
