import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "今日の予定は「なんにもしない」。 じまんのしっぽも くるりん耳も 今は おやすみなさい。" },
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
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563126,
				tcgplayer: 605473,
			},
		},
	],
	rarity: "Common",
	dexId: [26],
}

export default card
