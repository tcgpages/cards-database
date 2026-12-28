import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "フーパ" },
	illustrator: "so-taro",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "気に入った ものを リングを 使い 秘密の 住処へ 集めている。 リングを 潜って テレポートする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アサルトゲート" },
			damage: 90,
			cost: ["Darkness"],
			effect: { ja: "この番、このポケモンがベンチからバトル場に出ていないなら、このワザは失敗。このワザのダメージは弱点を計算しない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568767 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [720],
}

export default card
