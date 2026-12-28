import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

const card: Card = {
	set: Set,
	name: { ja: "ダイノーズ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "チビノーズと よばれる ちいさな ３つの ユニットを じりょくで じゆうじざいに あやつっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ノズパス" },
	level: 49,

	attacks: [
		{
			name: { ja: "ステルスロック" },
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。" },
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 70,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678478 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678478,
				tcgplayer: 609061,
			},
		},
	],
	rarity: "None",
	dexId: [476],
}

export default card
