import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "コマタナ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "キリキザンの 命令で 戦う。 獲物に しがみつき 刃を 食い込ませて 痛めつけるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "メタルクロー" },
			damage: 40,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604910,
				cardmarket: 569324,
			},
		},
	],
	rarity: "None",
	dexId: [624],
}

export default card
