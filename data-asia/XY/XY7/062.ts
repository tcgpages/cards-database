import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ペルシアン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "しなやかな 筋肉の おかげで 足音ひとつ 立てずに 歩ける。 獲物を 狩るときは 一瞬。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャース" },

	attacks: [
		{
			name: { ja: "ねこだまし" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "おそいかかる" },
			damage: "40+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563574,
				tcgplayer: 603956,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563574 },
		},
	],
	rarity: "Common",
	dexId: [53],
}

export default card
