import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "グラエナ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "ポチエナ" },

	attacks: [
		{
			name: { ja: "ごうだつ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ダメージを与える前に、相手についている「トレーナーのカード」を、すべてトラッシュする。" },
		},
		{
			name: { ja: "ダークバースト" },
			damage: "50+",
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "場に「カゲツのスタジアム」があるなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765729,
				tcgplayer: 609293,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765729 },
		},
	],
	rarity: "Rare",
	dexId: [262],
}

export default card
