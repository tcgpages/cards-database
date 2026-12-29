import { Card } from "../../../interfaces"
import Set from "../SVJP"

const card: Card = {
	set: Set,
	name: { ja: "かがやくゲッコウガ" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "忍者のように 神出鬼没。  素早い 動きで 翻弄しつつ  水の 手裏剣で 切り裂く。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かくしふだ" },
			effect: { ja: "自分の番に、自分の手札からエネルギーを1枚トラッシュするなら、1回使える。自分の山札を2枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "げっこうしゅりけん" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個トラッシュし、相手のポケモン2匹に、それぞれ90ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 770903,
				tcgplayer: 588614,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [658],
}

export default card
