import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "エレキブル" },
	illustrator: "BERUBURI",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "相手に しっぽの先を 押しつけ 瞬時に ２万ボルト 以上の 高圧 電流を 送りこむ。" },
	stage: "Stage1",
	evolveFrom: { ja: "エレブー" },

	attacks: [
		{
			name: { ja: "エレキウェーブ" },
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員に、それぞれ30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "でんげきは" },
			damage: 80,
			cost: ["Lightning", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568437,
				tcgplayer: 601646,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568437,
				tcgplayer: 601646,
			},
		},
	],
	rarity: "Rare",
	dexId: [466],
}

export default card
