import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "グライオン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "音をたてずに 空を 舞い 獲物に 近づくと 一瞬で 急所を 一突き するぞ！" },
	stage: "Stage1",
	evolveFrom: { ja: "グライガー" },

	attacks: [
		{
			name: { ja: "ポイズンサークル" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "相手のバトルポケモンをどくにする。次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
		{
			name: { ja: "つじぎり" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568670,
				tcgplayer: 601579,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568670 },
		},
	],
	rarity: "Rare",
	dexId: [472],
}

export default card
