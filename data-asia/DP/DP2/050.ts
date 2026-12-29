import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ラクライ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "たいもうに ためた でんきを つかい きんにくを しげきすることで しゅんぱつりょくを たかめる。" },
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "でんじぼうがい" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手プレイヤーは、手札からエネルギーを出して、バトルポケモンにつけることができない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699044,
				tcgplayer: 605787,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699044,
				tcgplayer: 605787,
			},
		},
	],
	rarity: "Common",
	dexId: [309],
}

export default card
