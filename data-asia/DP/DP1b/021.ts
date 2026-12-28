import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "はしる そくどは じそく240キロ。 たてがみの ほのおが はげしく もえ やの ように かけぬける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },
	level: 34,

	attacks: [
		{
			name: { ja: "かけぬける" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
		{
			name: { ja: "ひのこをちらす" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを1個トラッシュし、相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [78],
}

export default card
