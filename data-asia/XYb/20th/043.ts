import { Card } from "../../../interfaces"
import Set from "../20th"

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
			thirdParty: {
				cardmarket: 563074,
				tcgplayer: 605239,
			},
		},
	],
	rarity: "None",
	dexId: [53],
}

export default card
