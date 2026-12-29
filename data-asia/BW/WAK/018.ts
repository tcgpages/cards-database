import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "エレキブル" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "相手に しっぽの先を 押しつけ 瞬時に ２万ボルト 以上の 高圧 電流を 送りこむ。" },
	stage: "Stage1",
	evolveFrom: { ja: "エレブー" },

	attacks: [
		{
			name: { ja: "ヘッドボルト" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
		{
			name: { ja: "エレキスラッグ" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567920 },
		},
	],
	rarity: "None",
	dexId: [466],
}

export default card
