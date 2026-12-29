import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "しっぽを ふりまわして 相手を なぎ倒し 鋭い ツメで ズタズタに 引き裂いてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },
	level: 32,

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562466,
				tcgplayer: 606090,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [5],
}

export default card
