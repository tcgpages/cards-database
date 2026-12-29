import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "フライゴンex" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },
	suffix: "ex",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "サイコプロテクター" },
			effect: {
				ja: "このポケモンが、相手のワザによるダメージを受けるとき、自分の手札からカードを4枚までトラッシュしてよい。その場合、このポケモンが受けるダメージは、トラッシュしたカードの枚数×10ダメージぶん、小さくなる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スラッシュダウン" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、次の自分の番、自分は「スラッシュダウン」を使うことができない。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765750 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765750 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [330],
}

export default card
