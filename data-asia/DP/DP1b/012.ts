import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ハヤシガメ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "もりの なかの みずべで くらす。ひるまは もりの そとに でて こうらの きに ひかりを あてる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナエトル" },
	level: 21,

	attacks: [
		{
			name: { ja: "こうごうせい" },
			cost: ["Grass"],
			effect: { ja: "自分の山札の草エネルギーを1枚、自分のポケモンにつける。その後、山札を切る。" },
		},
		{
			name: { ja: "いあいぎり" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [388],
}

export default card
