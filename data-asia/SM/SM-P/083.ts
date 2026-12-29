import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ひかるホウオウ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "体は 七色に 輝き 飛んだあとは 虹が できると 神話に 残されている ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "きんのはばたき" },
			effect: {
				ja: "このポケモンが、バトル場で相手のワザのダメージを受けてきぜつしたとき、このポケモンについている基本エネルギーを2枚まで、自分のベンチポケモンに好きなようにつけ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "だいもんじ" },
			damage: 110,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598160,
				cardmarket: 468789,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [250],
}

export default card
