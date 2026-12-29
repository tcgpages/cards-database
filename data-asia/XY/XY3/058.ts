import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "チゴラス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "化石から 復活した ポケモン。 気に入らない ことが あると かんしゃくを 起こして 大暴れ。" },
	stage: "RESTORED",
	evolveFrom: { ja: "アゴの化石" },

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "かみくだく" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564113,
				tcgplayer: 603538,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564113 },
		},
	],
	rarity: "Common",
	dexId: [696],
}

export default card
