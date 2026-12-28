import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ヒマナッツ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "あるあさ とつぜん ふってくる。 オニスズメに おそわれると はっぱを はげしく ふって おいはらう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "キュアナッツ" },
			cost: ["Colorless"],
			effect: { ja: "自分のポケモン1匹のHPを「20」回復する。" },
		},
		{
			name: { ja: "タネばくだん" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669923,
				tcgplayer: 608011,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669923,
				tcgplayer: 608082,
			},
		},
	],
	rarity: "Common",
	dexId: [191],
}

export default card
