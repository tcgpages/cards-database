import { Card } from "../../../interfaces"
import Set from "../XYB"

const card: Card = {
	set: Set,
	name: { ja: "エアームド" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "いばらの 中に 巣を作る。 トゲで 傷つきながら 育てられた ヒナの 羽は 硬くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "アイアンウイング" },
			damage: 90,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563940,
				tcgplayer: 605120,
			},
		},
	],
	rarity: "None",
	dexId: [227],
}

export default card
