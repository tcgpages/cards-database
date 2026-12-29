import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "バンギラス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],

	description: { ja: "あたりの ちけいを かえるぐらい あさめしまえの ちからもち。 まわりを きにしない ふてぶてしい せいかく。" },
	stage: "Stage2",
	evolveFrom: { ja: "サナギラス" },

	attacks: [
		{
			name: { ja: "テールクラッシュ" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 80,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 669092 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669092 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "None",
	dexId: [248],
}

export default card
