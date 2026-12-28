import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ジュペッタ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "カゲボウズ" },

	attacks: [
		{
			name: { ja: "おんねん" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手プレイヤーがすでにとったサイドの数×10ダメージを追加する。" },
		},
		{
			name: { ja: "ベンチをあやつる" },
			damage: "40×",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のベンチポケモンの数ぶん、相手プレイヤーはコインを投げ、ウラ×40ダメージを相手に与える。このワザは、相手の弱点・抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765714 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765714 },
		},
	],
	rarity: "Rare",
	dexId: [354],
}

export default card
