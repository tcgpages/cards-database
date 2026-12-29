import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン2" },
	illustrator: "HiRON",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "惑星 開発が できるように バージョンアップ されたのだが まだまだ 難しかった ようだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポリゴン" },

	attacks: [
		{
			name: { ja: "はかいビーム" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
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
				cardmarket: 567572,
				tcgplayer: 602760,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 567572 },
		},
	],
	rarity: "Common",
	dexId: [233],
}

export default card
