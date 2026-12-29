import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "電気が たまってくると 筋肉が 刺激され いつもより 攻撃的に なってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	attacks: [
		{
			name: { ja: "エレキサークル" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×20ダメージ。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792326,
				tcgplayer: 606453,
			},
		},
	],
	rarity: "None",
	dexId: [26],
}

export default card
