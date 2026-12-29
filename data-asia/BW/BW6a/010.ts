import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "ヒトカゲの しっぽの 炎は 命の ともしび。 元気な ときは 炎も 力強く 燃え上がる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すいこむ" },
			cost: ["Fire"],
			effect: { ja: "自分のトラッシュから炎エネルギーを2枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "ほのお" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568546,
				tcgplayer: 601549,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568546,
				tcgplayer: 601549,
			},
		},
	],
	rarity: "Common",
	dexId: [4],
}

export default card
