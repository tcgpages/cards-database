import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ジュペッタ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "捨てられた 怨念で 生まれる。 大切に されると 満足して 元の ヌイグルミに 戻るという。" },
	stage: "Stage1",
	evolveFrom: { ja: "カゲボウズ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たいかののろい" },
			effect: {
				ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。相手の進化しているベンチポケモンを1匹選び、「進化カード」を1枚はがして退化させる。はがしたカードは、相手の手札にもどす。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ホロウショット" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571913 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [354],
}

export default card
