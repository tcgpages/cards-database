import { Card } from "../../../interfaces"
import Set from "../DPs-Sg"

const card: Card = {
	set: Set,
	name: { ja: "サマヨール" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ヨマワル" },
	level: 40,

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "トリックルーム" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "場に自分の「スタジアム」があるなら、20ダメージを追加。場に相手の「スタジアム」があるなら、自分のダメージカウンターを2個とる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690550 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690550,
				tcgplayer: 609087,
			},
		},
	],
	rarity: "None",
	dexId: [356],
}

export default card
