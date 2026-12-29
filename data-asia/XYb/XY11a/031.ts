import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ドクロッグ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "こぶしの トゲからは かすり傷でも 命を 落とすほどの 猛毒を 分泌する。" },
	stage: "Stage1",
	evolveFrom: { ja: "グレッグル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "どくのこうそ" },
			effect: { ja: "このポケモンは、相手のどくのポケモンから、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくづき" },
			damage: 50,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562649,
				tcgplayer: 603257,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562649 },
		},
	],
	rarity: "Uncommon",
	dexId: [454],
}

export default card
