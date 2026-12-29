import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "スピンロトム" },
	illustrator: "Motofumi Fujiwara",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Basic",
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "スピンシフト" },
			effect: { ja: "自分の番に1回使える。この番の終わりまで、このポケモンのタイプは無タイプになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "せんぷう" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手と相手についているすべてのカードを、相手プレイヤーの手札にもどす。" },
		},
		{
			name: { ja: "エアスラッシュ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678114,
				tcgplayer: 607228,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678114 },
		},
	],
	rarity: "Uncommon",
	dexId: [479],
}

export default card
