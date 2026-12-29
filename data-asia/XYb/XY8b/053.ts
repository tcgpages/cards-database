import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ムクホーク" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "ムクホークに なると 群れから 離れて １匹で 生きていく。 強靭な 翼を 持っている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ムクバード" },

	attacks: [
		{
			name: { ja: "せんぷうスラッシュ" },
			damage: 70,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "ブレイブバード" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563436,
				tcgplayer: 604118,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563436 },
		},
	],
	rarity: "Uncommon",
	dexId: [398],
}

export default card
