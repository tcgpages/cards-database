import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "シビビール" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "食欲 おうせいな ポケモン。 獲物を 見つけると 襲いかかり 電気で しびれさせてから 食べる。" },
	stage: "Stage1",
	evolveFrom: { ja: "シビシラス" },

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ショックボルト" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについている雷エネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569264,
				tcgplayer: 601375,
			},
		},
	],
	rarity: "Common",
	dexId: [603],
}

export default card
