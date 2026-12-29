import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "タテトプス" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "１億年前の 地層から 掘り出された 化石から 生まれた。 とても 頑丈な 顔を 持つ。" },
	stage: "RESTORED",
	evolveFrom: { ja: "たての化石 タテトプス" },

	attacks: [
		{
			name: { ja: "いしあたま" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562652,
				tcgplayer: 603248,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562652,
				tcgplayer: 603248,
			},
		},
	],
	rarity: "Common",
	dexId: [410],
}

export default card
