import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "マンムー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "1まんねんまえの こおりの したから はっけんされた ことも あるほど おおむかしから いた ポケモン。" },
	stage: "Stage2",
	evolveFrom: { ja: "イノムー" },

	attacks: [
		{
			name: { ja: "こごえるかぜ" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ゆきあらし" },
			damage: 70,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "ダメカンがのっている相手のベンチポケモン全員にも、それぞれ20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668806,
				tcgplayer: 608397,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668806 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668806,
				tcgplayer: 608478,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668806 },
		},
	],
	rarity: "Holo Rare",
	dexId: [473],
}

export default card
