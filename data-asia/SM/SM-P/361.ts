import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "時間を超えて あちこち さまよう。 セレビィが 姿を 現した 森は 草木が 生い茂るという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "グレートコール" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札にある、それぞれちがう名前の「ポケモンGX」を3枚まで、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ねんりき" },
			damage: 40,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598438,
				cardmarket: 471439,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [251],
}

export default card
