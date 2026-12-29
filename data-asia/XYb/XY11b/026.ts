import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "アノプス" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "化石から 復活した ポケモンの 先祖の 一種。 海で 暮らし ツメで 獲物を 捕まえる。" },
	stage: "RESTORED",
	evolveFrom: { ja: "ツメの化石 アノプス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふくげんバリア" },
			effect: { ja: "このポケモンがいるかぎり、自分の復元ポケモン全員の弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "シザークロス" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562585,
				tcgplayer: 603265,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562585,
				tcgplayer: 603265,
			},
		},
	],
	rarity: "Common",
	dexId: [347],
}

export default card
