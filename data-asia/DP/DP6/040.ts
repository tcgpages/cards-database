import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "サマヨール" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ヨマワル" },
	level: 41,

	attacks: [
		{
			name: { ja: "やみのひとつめ" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "のぞむなら、自分の手札を1枚トラッシュしてよい。その場合、相手プレイヤーも手札を1枚トラッシュ。" },
		},
		{
			name: { ja: "おそいかかる" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690599,
				tcgplayer: 608138,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690599,
				tcgplayer: 608138,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [356],
}

export default card
