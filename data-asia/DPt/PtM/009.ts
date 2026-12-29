import { Card } from "../../../interfaces"
import Set from "../PtM"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "あいての はっする はどうを キャッチすることで かんがえや うごきを よみとることが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },
	level: 39,

	attacks: [
		{
			name: { ja: "ブロッキングパンチ" },
			damage: 40,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-20」される。" },
		},
		{
			name: { ja: "スマッシュキック" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676437,
				tcgplayer: 607913,
			},
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card
