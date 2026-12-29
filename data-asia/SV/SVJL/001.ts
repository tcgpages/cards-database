import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "GIDORA",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "生まれたときから しっぽに 炎が  ともっている。 炎が 消えたとき  その 命は 終わって しまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まるやけ" },
			cost: ["Fire"],
			effect: { ja: "場に出ているスタジアムをトラッシュする。" },
		},
		{
			name: { ja: "ひをはく" },
			damage: 30,
			cost: ["Fire", "Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770845,
				tcgplayer: 588643,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [4],
}

export default card
