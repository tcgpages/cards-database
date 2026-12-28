import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "メガサーナイトEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fairy", "Psychic"],
	stage: "MEGA",
	evolveFrom: { ja: "サーナイトEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ディスペアーレイ" },
			damage: "110+",
			cost: ["Fairy", "Colorless"],
			effect: { ja: "自分のベンチポケモンを好きなだけトラッシュし、トラッシュしたベンチポケモンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562598 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562598 },
		},
	],
	rarity: "Double rare",
	dexId: [282],
}

export default card
