import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "エアームド" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "てつのような かたい よろいに おおわれている。じそく３００キロの スピードで おおぞらを とびまわる。" },
	stage: "Basic",
	level: 31,

	attacks: [
		{
			name: { ja: "エアクラッシュ" },
			damage: 20,
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "はがねのつばさ" },
			damage: 40,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698722,
				tcgplayer: 606792,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698722,
				tcgplayer: 606792,
			},
		},
	],
	rarity: "Rare",
	dexId: [227],
}

export default card
