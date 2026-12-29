import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "グランブル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 120,
	types: ["Fairy"],

	description: { ja: "大きな 口を 開いて 太い キバを 見せつければ たいていの ポケモンは 逃げ出す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブルー" },

	attacks: [
		{
			name: { ja: "どっきりバーク" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札からオモテを見ないで3枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "あばれまわる" },
			damage: 120,
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563357,
				tcgplayer: 604018,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563357 },
		},
	],
	rarity: "Uncommon",
	dexId: [210],
}

export default card
