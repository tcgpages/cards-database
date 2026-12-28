import { Card } from "../../../interfaces"
import Set from "../Bb"

const card: Card = {
	set: Set,
	name: { ja: "ブーバーン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "せっし 2000どの ひのたまを うでの さきから うちだす。 くちから はく いきも もえている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブーバー" },

	attacks: [
		{
			name: { ja: "ハードクラッシュ" },
			damage: "50×",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から3枚トラッシュし、その中のエネルギーの枚数×50ダメージ。" },
		},
		{
			name: { ja: "マントルバズーカ" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを2個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669888,
				tcgplayer: 609434,
			},
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 609434 },
		},
	],
	rarity: "None",
	dexId: [467],
}

export default card
