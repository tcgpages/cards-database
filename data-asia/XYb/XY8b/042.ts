import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "イベルタル" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: { ja: "寿命が つきるとき あらゆる 生き物の 命を 吸いつくし 繭の 姿に 戻るという。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "フライトナイト" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、おたがいの場の「ポケモンのどうぐ」の効果は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "しっこくのやり" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチの「ポケモンEX」を1匹選び、そのポケモンにも60ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563425,
				tcgplayer: 604124,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563425 },
		},
	],
	rarity: "Rare",
	dexId: [717],
}

export default card
