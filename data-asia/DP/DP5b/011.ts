import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ヒトデマン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "あかい コアが あるかぎり からだが ちぎれても すぐに さいせいする。 まよなか コアが てんめつする。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "じこさいせい" },
			cost: ["Colorless"],
			effect: { ja: "自分のエネルギーを1個トラッシュし、自分のダメージカウンターを3個とる。" },
		},
		{
			name: { ja: "かいてんアタック" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698339,
				tcgplayer: 607004,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698339,
				tcgplayer: 607004,
			},
		},
	],
	rarity: "Common",
	dexId: [120],
}

export default card
