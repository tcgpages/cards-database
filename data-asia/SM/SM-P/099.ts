import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "OOYAMA",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "テレパシーで 仲間と 交信する。 植物と ある種の タイプの 遺伝子を 併せ持つと いう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねんりき" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598176,
				cardmarket: 468869,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [102],
}

export default card
