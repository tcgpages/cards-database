import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "コマタナ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "全身が 刃物の ポケモン。 戦いで 刃こぼれすると 河原の 石で 刃を とぐ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きりおとす" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "メタルクロー" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564530,
				tcgplayer: 603118,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564530,
				tcgplayer: 603118,
			},
		},
	],
	rarity: "Common",
	dexId: [624],
}

export default card
