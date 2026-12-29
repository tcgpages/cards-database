import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "はなばたけの なかで くらしているが からだを まるめると はなのように みえるため だれも きづかないのだ。" },
	stage: "Basic",
	level: 42,

	attacks: [
		{
			name: { ja: "フラワーアロマ" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "自分のダメージカウンターを2個とり、相手をねむりにする。" },
		},
		{
			name: { ja: "ダメージエイド" },
			damage: "30+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手が特殊状態なら、50ダメージを追加。その後、相手の特殊状態をすべて回復させる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690570,
				tcgplayer: 608216,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 690570 },
		},
	],
	rarity: "Holo Rare",
	dexId: [492],
}

export default card
